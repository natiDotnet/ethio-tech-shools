# Chapter 38: `<label>` Element

> `<label>` improves form usability and accessibility by linking a text label to a `<checkbox>`, `<radio>`, or `<switch>` so tapping the text toggles the control.

## In This Chapter
* Focusing & Triggering Associated Form Controls

## Using `<label>`
Wrap a control inside `<label>` or link it via `for="controlId"` so tapping the text toggles the control.

```maml
<checkbox id="agree" />
<label for="agree">I accept the terms</label>
```
