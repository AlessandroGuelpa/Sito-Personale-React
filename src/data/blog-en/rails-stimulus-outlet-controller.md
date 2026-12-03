Use a **Stimulus outlet** when one controller needs to call a method on another controller and you know which instance should receive the command. For example, a toolbar can select all orders in a list that Rails renders elsewhere on the page. The toolbar decides when to run the command. The list decides which checkboxes it can change.

A target identifies an element within its own controller’s scope. In the example, each checkbox is a target, while the outlet is the controller instance that manages the list. If you want to see how a button, action and target fit together first, start with the [Rails tutorial on Stimulus controllers, targets and actions](/blog/rails-stimulus-js-leggero).

## Connect the toolbar to the list of pending orders

The example has three pending orders. Order 101 is already selected, 102 can be selected, and 103 is disabled. A second list contains order 201. Add this markup to a Rails view in an app with Stimulus already configured. The toolbar and lists are siblings.

~~~html
<div data-controller="bulk-toolbar"
     data-bulk-toolbar-order-list-outlet="#pending-orders">
  <button type="button" data-action="click->bulk-toolbar#selectAll">
    Select pending orders
  </button>
  <p role="status" data-bulk-toolbar-target="status"></p>
</div>

<fieldset id="pending-orders" data-controller="order-list">
  <legend>Pending</legend>
  <label><input type="checkbox" data-order-list-target="order" checked> 101</label>
  <label><input type="checkbox" data-order-list-target="order"> 102</label>
  <label><input type="checkbox" data-order-list-target="order" disabled> 103</label>
</fieldset>

<fieldset id="archived-orders" data-controller="order-list">
  <legend>Archived</legend>
  <label><input type="checkbox" data-order-list-target="order"> 201</label>
</fieldset>
~~~

Save the two controllers in `app/javascript/controllers`. Stimulus reads `data-bulk-toolbar-order-list-outlet` as a CSS selector. That selector points to `#pending-orders`, which must declare `data-controller="order-list"`. The archived list uses the same controller, but its ID keeps it outside this connection.

~~~javascript
// order_list_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["order"]

  selectAll() {
    const selectable = this.orderTargets.filter(
      (checkbox) => !checkbox.matches(":disabled")
    )
    selectable.forEach((checkbox) => {
      checkbox.checked = true
    })
    return selectable.length
  }
}
~~~

~~~javascript
// bulk_toolbar_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static outlets = ["order-list"]
  static targets = ["status"]

  selectAll() {
    if (!this.hasOrderListOutlet) {
      this.statusTarget.textContent = "List unavailable."
      return
    }

    const count = this.orderListOutlet.selectAll()
    this.statusTarget.textContent = `${count} selectable orders checked.`
  }
}
~~~

Click the button. Order 101 stays checked and 102 becomes checked. Orders 103 and 201 stay as they were. The message shows **2**, the number of selectable orders that are now checked. That includes 101, which was checked before the click. A second click should produce the same result. The example changes checkboxes in the browser. Sending or saving the selection would require an explicit step in the application.

## Check what happens when the list disappears

After trying the normal case, remove the `#pending-orders` fieldset from the Elements panel in your browser’s developer tools. Then click the button again. You should see “List unavailable” with no console errors. Order 201 should still be unchecked. The `hasOrderListOutlet` check prevents access to the singular property when the expected instance is missing.

Now reinsert the same list markup with the same ID and initial selections. Wait until it appears in the DOM and try the button again. Order 102 should become checked again. The toolbar reads the outlet when it needs it, so it can work with the newly connected list. This check is useful if a Turbo response replaces that block while the page is in use. If you keep a reference to the old controller in a variable, you could carry on working with elements that have been removed.

Try an empty list too. Keep the fieldset and its controller in place, then remove all three checkboxes. The expected message shows **0**. The connection works and the list has no selectable rows. If each list can appear more than once on the same page, generate a unique ID for each toolbar and list pair and repeat the test with two instances.

## Keep the list method small

Have the toolbar call a method such as `selectAll()`. You can then change the markup for the rows or add a rule for excluding them inside the controller that manages them. Setting `checked` in JavaScript does not automatically fire a `change` event. If the page relies on that event to update other data, define and verify that update as well. Finish with three repeatable cases: a list with mixed rows, an empty list, and a missing list. The expected results are **2, 0 and “List unavailable”**.

## Sources

- [Stimulus — Outlets reference](https://stimulus.hotwired.dev/reference/outlets)
- [Stimulus — Targets reference](https://stimulus.hotwired.dev/reference/targets)
- [HTML Living Standard — checkbox behavior](https://html.spec.whatwg.org/multipage/input.html#checkbox-state-(type=checkbox))
