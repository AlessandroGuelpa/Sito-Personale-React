Use **rowTargetConnected** and **rowTargetDisconnected** when a Stimulus controller needs to react to individual rows entering or leaving its container. The **connect** method applies to the controller container itself. If Turbo replaces only the contents of the list, that container can stay in place and connect will not run again. A counter updated only there can keep showing the initial value.

## Counting the rows on screen

Imagine a Rails view with order lines. The page starts with two codes, A-101 and B-205. The server may later insert a row or update the list. The requirement is to show how many rows are present in the view, regardless of how they got there. Before adding callbacks, you can review how to declare [controllers and targets in the introductory Stimulus guide for Rails](/blog/rails-stimulus-js-leggero).

In a Rails app that already uses Stimulus with its standard controller registration, save the file named in the comment and insert the markup into the view. The total lives in the stable container, outside the list that gets updated. Rails can render the initial number, such as the 2 in the example, so the value is available on the first load.

~~~html
<section data-controller="line-count">
  <p>Righe / Rows: <output data-line-count-target="total">2</output></p>
  <ul id="order-lines">
    <li data-line-count-target="row">A-101</li>
    <li data-line-count-target="row">B-205</li>
  </ul>
</section>
~~~

~~~javascript
// app/javascript/controllers/line_count_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["row", "total"]

  connect() {
    this.renderCount()
  }

  rowTargetConnected() {
    this.renderCount()
  }

  rowTargetDisconnected() {
    this.renderCount()
  }

  renderCount() {
    this.totalTarget.textContent = String(this.rowTargets.length)
  }
}
~~~

Each callback reads the current list of targets. This avoids keeping a variable that has to go up or down on every notification. If three rows arrive together, the count still comes from the DOM. It may be calculated more than once, but the same set of rows produces the same result. For a small list, the cost is modest. If the page displays thousands of rows or receives very frequent updates, measure the cost before reusing this pattern.

Stimulus notifies the initial targets before calling connect. Here the callbacks can update the total at that point because the total element is part of the initial markup. Connect also handles the case where the list starts empty and there is no initial row callback to run. If the total were optional, you would need to check hasTotalTarget before accessing it. The example treats it as a required part of the view.

## Try a replacement without reloading the page

Open the page and check that the number is **2**. In the developer tools, add an li element to order-lines with code C-309 and the same data-line-count-target attribute as the other rows. Once the update settles, the total should be **3**. Remove A-101 and check that it returns to **2**. Empty the list and check that it shows **0**. You can then repeat the test with the Stream your app actually uses, keeping the container in place.

Callbacks run asynchronously in response to DOM mutations. If you automate the test, wait for the expected value to appear in the output. An immediate read, in the same JavaScript call that inserts the row, may still return the previous value. Also try inserting an li without the target attribute. The number should stay the same because you are counting rows marked as data. This lets you show a “No results” row, for example, without counting it as a product.

During a target callback, Stimulus pauses the relevant target observer. If the callback adds another target with the same name, avoid relying on a second notification. Here the callback updates only the text of the total, leaving the rows alone. For resources that live as long as the controller, such as a timer, use the connect and disconnect pair described in the [Stimulus best practices for timers and events](/blog/rails-stimulus-buone-pratiche). For the counter, the decisive test is seeing the total change while the container stays connected.

## Sources

- [Hotwire Stimulus — Targets](https://stimulus.hotwired.dev/reference/targets)
- [Hotwire Stimulus — Lifecycle callbacks](https://stimulus.hotwired.dev/reference/lifecycle-callbacks)
