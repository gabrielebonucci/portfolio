import { DemoChat } from "./demo-chat"
import { PhoneStage } from "./phone-stage"

// The phone with the live chat and the privacy line under it. Used on the home and on the WhatsApp service page.
export function LiveDemo() {
  return (
    <div id="demo" className="scroll-mt-8">
      <PhoneStage>
        <DemoChat />
      </PhoneStage>
      <p className="mx-auto mt-8 max-w-[320px] text-center text-sm text-fg-soft">
        Demo con un locale inventato: non scrivere dati personali. I messaggi passano da Groq.
      </p>
    </div>
  )
}
