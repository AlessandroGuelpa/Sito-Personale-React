Use **Stimulus Values** when a controller needs to read a typed parameter from HTML. In Rails, you can use the same controller for two product descriptions with different limits. The view sets each field’s limit, and the controller calculates how much room is left. If the value changes in the HTML, Stimulus can update the counter without waiting for the user to type again.

In this example, the limit is informational. The field can go over it, and the message shows by how much. This makes it possible to distinguish an absent limit from a limit set to zero, two configurations that the numeric value alone can represent in the same way.

## Pass the limit from the view to the controller

In a Rails page with Stimulus already configured, add this markup. Leave the initial text in the textarea so you can repeat the test with the same input. Put the value attribute on the element that carries `data-controller`. Targets belong on the elements the controller needs to read or update. For a refresher on connecting these elements, see the [guide to Stimulus controllers, targets and actions in Rails](/blog/rails-stimulus-js-leggero).

~~~html
<div data-controller="description-counter"
     data-description-counter-limit-value="8">
  <label for="product-description">Product description</label>
  <textarea id="product-description"
            aria-describedby="product-description-count"
            data-description-counter-target="input"
            data-action="input->description-counter#render">Demo</textarea>
  <p id="product-description-count"
     data-description-counter-target="count"></p>
</div>
~~~

Save the controller in `app/javascript/controllers/description_counter_controller.js`. Declaring `limit` as `Number` gives you a numeric getter, a setter that rewrites the attribute, and a property that reports whether the value is present.

~~~javascript
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["input", "count"]
  static values = { limit: Number }

  connect() {
    this.render()
  }

  limitValueChanged() {
    this.render()
  }

  render() {
    const used = this.inputTarget.value.length

    if (!this.hasLimitValue) {
      this.countTarget.textContent = "Length: " + used
      return
    }

    const remaining = this.limitValue - used
    this.countTarget.textContent = remaining < 0
      ? "Over the limit by: " + -remaining
      : "Space remaining: " + remaining
  }
}
~~~

The `render` method reads the current text and updates only the message. It can run when the controller connects, while the user types, and when the limit changes. It does not keep an incremental count, so pasting or deleting a block of text uses the same path as a single keystroke. The value callback has no need to store a second copy of the limit.

## Test an absent value and a zero limit

With the text `Demo` and a limit of 8, expect “Space remaining: 4”. In the browser’s developer tools, change the container attribute to `data-description-counter-limit-value="3"`. Once Stimulus observes the change, the message becomes “Over the limit by: 1” even without an input event.

Now set the attribute to `"0"`. The message should show that the text is 4 over the limit. Finally, remove the attribute entirely. The message should become “Length: 4”. Reading a numeric value with no attribute and no custom default returns zero. `hasLimitValue` distinguishes the absence of the attribute from a zero declared in the markup.

To check that the configuration is local to the component, duplicate the block with different IDs and set the second limit to 12. The second counter begins with 8 units remaining. Changing the first limit should update only the first instance.

## Inspect the markup Rails actually rendered

If the counter shows only the length when the view is supposed to supply a limit, inspect the container in the browser. Look for the full attribute name and check that it is on the same element as `data-controller`. When the page has several product cards, check the value on the card you are testing. The ERB file can contain the right expression and still receive missing data when the view renders.

Also check that both targets appear in the rendered section. This example requires both of them. If your view can omit the counter, attach the controller only to the version that includes the field and the message.

## Agree on what the server should count

The JavaScript counter uses `String.length`, so it measures UTF-16 code units. For example, `Demo🐕` takes 6 units and shows 2 remaining with a limit of 8. If the product requires a count of user-perceived characters, define that rule in the backend too and test strings with emoji or combining marks. If the limit is a requirement for saving, validate it in Rails. The counter provides immediate feedback while the user types.

## Sources

- [Stimulus — Values, types and callbacks](https://stimulus.hotwired.dev/reference/values)
- [ECMAScript — the String type and UTF-16 code units](https://tc39.es/ecma262/#sec-ecmascript-language-types-string-type)
