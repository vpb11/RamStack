import { createRoot } from "react-dom/client";
import "./index.css";
import { Route, Switch } from "wouter";
import Home from "./pages/test";



createRoot(document.getElementById("root")!).render(
      <Switch>
    <Route path="/" component={Home}>
      <Home />
    </Route>
    
    {/* Default route in a switch */}
    <Route>404: No such page!</Route>
  </Switch>
);
