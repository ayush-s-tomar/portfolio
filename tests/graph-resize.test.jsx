import { cleanup, render } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import AgentGraph from '../src/components/AgentGraph';

it('redraws the static graph after container and window resizes while offscreen', () => {
  const context = {
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    stroke: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
  };
  let notifyResize;
  class ResizeObserverMock {
    constructor(callback) {
      notifyResize = callback;
    }

    observe() {}
    disconnect() {}
  }

  vi.stubGlobal('ResizeObserver', ResizeObserverMock);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context);
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
    width: 640,
    height: 360,
    top: 0,
    left: 0,
    right: 640,
    bottom: 360,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });

  render(<AgentGraph />);
  expect(context.stroke).toHaveBeenCalledTimes(1);

  notifyResize();
  expect(context.stroke).toHaveBeenCalledTimes(2);

  window.dispatchEvent(new Event('resize'));
  expect(context.stroke).toHaveBeenCalledTimes(3);

  cleanup();
});
