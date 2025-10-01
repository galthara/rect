import { KgButton } from "./KgButton";
import Hello from "./Hello";
import Random from "./Random";
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return <>
    <div>
      <h1>
        this is the  best React course
      </h1>
      <button type="button" class="btn btn-success">Success</button>
      <Hello></Hello>
      <Random></Random>
    </div>
  </>
}

export default App;