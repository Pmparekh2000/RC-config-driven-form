import logo from "./logo.svg";
import "./App.css";
import Form from "./components/Form";
import { FORM_SCHEMA } from "./utils/formSchema";

function App() {
  const handleFormSubmit = (formData) => {
    console.log(formData);
  };

  return (
    <div className="App">
      <Form schema={FORM_SCHEMA} onSubmit={handleFormSubmit} />
    </div>
  );
}

export default App;
