// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ProjectClip from './ProjectClip.vue';
import { mockReducedMotion, mountComponent, stubIntersectionObserver } from '@/test/factories';

const CLIP = { src: '/images/clip.mp4', poster: '/images/clip.webp' };

let scrollIntoView;
let play;
let pause;

const mountClip = ({ isReducedMotion = false } = {}) => {
  mockReducedMotion(isReducedMotion);
  return mountComponent(ProjectClip, { props: CLIP });
};

describe('ProjectClip', () => {
  beforeEach(() => {
    scrollIntoView = stubIntersectionObserver();
    play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockReturnValue();
  });

  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('downloads and plays nothing until it is on screen', () => {
    const { root } = mountClip();
    expect(root.querySelector('video').getAttribute('preload')).toBe('none');
    expect(play).not.toHaveBeenCalled();
  });

  it('plays on screen and stops when scrolled away', () => {
    mountClip();
    scrollIntoView();
    expect(play).toHaveBeenCalledOnce();
    scrollIntoView.away();
    expect(pause).toHaveBeenCalledOnce();
  });

  it('shows only the poster to who asked for less motion', () => {
    mountClip({ isReducedMotion: true });
    scrollIntoView();
    expect(play).not.toHaveBeenCalled();
  });
});
