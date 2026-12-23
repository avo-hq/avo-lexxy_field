// Registers the <lexxy-editor> custom elements on import.
import * as Lexxy from "@37signals/lexxy"
import "./controllers"

// Each bundled Lexxy copy (avo-ai has one) defines lexxy-* on an unguarded timer; the second throws NotSupportedError.
// Drop duplicates, as the registry keeps the first anyway; set at load so it wins whatever order bundles load in.
const define = CustomElementRegistry.prototype.define
CustomElementRegistry.prototype.define = function (name, ...rest) {
  if (name.startsWith("lexxy-") && this.get(name)) return

  define.call(this, name, ...rest)
}

// Avo's layout never loads the host's JS, and Lexxy defines its elements once this task ends, so this event is the
// host's only hook for `Lexxy.configure`. An inline listener in avo/partials/head parses before this deferred bundle.
window.Lexxy = Lexxy
document.dispatchEvent(new CustomEvent("avo:lexxy:configure", { detail: Lexxy }))
