import { createRoot } from "react-dom/client"; 
import { BrowserRouter } from "react-router"; 
import App from "./App"; 
import AuthContext from './components/AuthContext';
import "./index.css";

createRoot(document.getElementById("root")).render( 
<BrowserRouter> 
<AuthContext>
<App /> 
</AuthContext>
</BrowserRouter> 
); 