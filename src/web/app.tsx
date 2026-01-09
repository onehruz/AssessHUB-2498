import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import Login from "./pages/login";
import Signup from "./pages/signup";
import ForgotPassword from "./pages/forgot-password";
import Dashboard from "./pages/dashboard";
import Tests from "./pages/tests";
import TestCreate from "./pages/test-create";
import Candidates from "./pages/candidates";
import Results from "./pages/results";
import Analytics from "./pages/analytics";
import Settings from "./pages/settings";
import TakeTest from "./pages/take-test";

function App() {
	return (
		<Provider>
			<Switch>
				<Route path="/" component={Login} />
				<Route path="/login" component={Login} />
				<Route path="/signup" component={Signup} />
				<Route path="/forgot-password" component={ForgotPassword} />
				<Route path="/dashboard" component={Dashboard} />
				<Route path="/tests" component={Tests} />
				<Route path="/tests/new" component={TestCreate} />
				<Route path="/tests/:id/edit" component={TestCreate} />
				<Route path="/candidates" component={Candidates} />
				<Route path="/results" component={Results} />
				<Route path="/analytics" component={Analytics} />
				<Route path="/settings" component={Settings} />
				<Route path="/test/:id" component={TakeTest} />
			</Switch>
		</Provider>
	);
}

export default App;
