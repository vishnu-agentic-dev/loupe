// Fixture: React triggers for the honest-behaviour, AI-copy and chart rules. The rule ID is named beside each trigger.
import { useEffect } from 'react';

export function Extras() {
  useEffect(() => {
    Notification.requestPermission(); // E4: a permission asked on load
  }, []);
  return (
    <section>
      <p>Thinking...</p>{/* C11: progress text with no noun */}
      <p>92% match</p>{/* C12: a bare confidence number */}
      <p>As an AI, I'd love to help you today.</p>{/* C13: gushing assistant copy */}
      <input placeholder="Ask anything" />{/* C14: a generic prompt placeholder */}
      <label><input type="checkbox" defaultChecked /> Send me marketing emails from partners</label>{/* E1: a pre-ticked consent box */}
      <button>No thanks, I don't want to save money</button>{/* E2: confirmshaming */}
      <video src="intro.mp4" autoPlay loop />{/* E3: sound that plays by itself */}
      <h1 style={{ fontSize: '8vw' }}>Scales with the window</h1>{/* Y13: vw text with no clamp */}
      <input type="password" autoComplete="off" onPaste={(e) => e.preventDefault()} />{/* A9: autocomplete off and blocked paste */}
      <button aria-hidden="true">Hidden but focusable</button>{/* A10: aria-hidden on a button */}
      <Pie data={[1, 2, 3]} />{/* D1: a pie chart */}
    </section>
  );
}
