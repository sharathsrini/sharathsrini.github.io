// Hand tracking is switched off on this page, so no camera is ever asked
// for. This stub keeps the interface that the rest of the Helios code reads.
export function createGestureController() {
  const hand = () => ({ present: false, x: 0, y: 0, pinchRatio: 1, targetNodeId: null });
  return {
    running: false,
    skeletonVisible: false,
    projectedHands: [],
    actHand: hand(),
    zoomHand: hand(),
    zoomSide: "left",
    pinchDown: 0.5,
    maxZoom: 5.2,
    step() {},
    toggle() {},
    swapHands() {},
  };
}
