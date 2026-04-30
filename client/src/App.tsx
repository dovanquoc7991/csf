import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Posts from "@/pages/Posts";
import PostDetail from "@/pages/PostDetail";
import Admin from "@/pages/Admin";
import AdminLogin from "@/pages/AdminLogin";
import ChatWidget from "./components/ChatWidget";
import BackToTopButton from "./components/ui/BackToTopButton";
import { AuthProvider } from "./hooks/use-auth";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/posts" component={Posts} />
      <Route path="/posts/:id" component={PostDetail} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router />
        <Toaster />
        <ChatWidget />
        <BackToTopButton />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
