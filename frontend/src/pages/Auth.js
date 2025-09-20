import React from 'react';
import { Route, Switch, Link, Redirect } from 'react-router-dom';
import Login from './auth/Login';
import Signup from './auth/Signup';
import Forgot from './auth/Forgot';

export default function Auth(){
  return (
    <div className="row">
      <div className="col-md-12 text-center mb-3">
        <Link to="/auth/login" className="btn btn-link">Login</Link>
        <Link to="/auth/signup" className="btn btn-link">Signup</Link>
      </div>
      <Switch>
        <Route path="/auth/login" component={Login} />
        <Route path="/auth/signup" component={Signup} />
        <Route path="/auth/forgot" component={Forgot} />
        <Redirect to="/auth/login" />
      </Switch>
    </div>
  )
}
