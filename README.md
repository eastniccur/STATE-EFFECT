# Scale-Axis React Synchronization Sandbox: Forex Price Watcher

A lightweight, high-performance financial engineering interface built with React to demonstrate professional data state management and real-time synchronization. This project mimics a production financial dashboard by monitoring currency thresholds and managing persistent client-side caching.

---

## 🛠️ Software Development Life Cycle (SDLC) Blueprint

Before implementing any code, the application framework was structured during the **Design Phase** to fulfill four explicit User Interface and Data criteria:

1. **Reactive Data Presentation:** Render clean output text fields displaying the dynamic `Current Price` and target `Alert Price` alongside their initial starting boundaries.
2. **State Mutation Interface:** Integrate an interactive control button that securely increments the current asset price.
3. **User-Defined Threshold Configuration:** Embed a numeric input field allowing real-time structural adjustments to the alert target.
4. **Conditional Alert Layer:** Dedicate a conditional interface layout space that activates instantly only when specific market conditions are met.

---

## 🔬 Core Engineering Concepts Learned

Through the execution of this codebase, I mastered three fundamental pillars of modern front-end engineering:

### 1. Unified State Architecture (`useState`)
* **State Encapsulation:** Isolated volatile UI parameters (`currentPrice`, `alertPrice`, and `isAlertTriggered`) into granular local memory buckets.
* **Functional Updater Pattern:** Implemented `setCurrentPrice(prev => prev + 1)` on interaction triggers to eliminate race conditions and guarantee arithmetic execution stability.
* **Type Safety Handling:** Enforced type casting via `Number(e.target.value)` inside input change handlers to prevent string-concatenation bugs during downstream mathematical evaluations.

### 2. Multi-Variable Effect Synchronization (`useEffect`)
* **Side-Effect Management:** Established an automated background synchronization engine that triggers computation protocols *after* the DOM finishes rendering.
* **The Dependency Matrix:** Handled complex synchronization tracking by binding the effect hook to a multi-variable dependency matrix (`[currentPrice, alertPrice]`), forcing the engine to evaluate states only when relevant values fluctuate.
* **Threshold Computation:** Designed clean boolean synchronization logic to toggle states seamlessly:
  ```javascript
  if (currentPrice >= alertPrice) {
    setIsAlertTriggered(true);
  } else {
    setIsAlertTriggered(false);
  }