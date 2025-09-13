import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardBody, Col, Row, Form, FormGroup, Input, Button } from 'reactstrap';

const Login = () => {
  const [user, setUser] = useState('');
  const [pwd, setPwd] = useState('');
  const [errMsg, setErrMsg] = useState('');
  const navigate = useNavigate();

  const fetchMemberId = async (email, password) => {
    try {
      const requestBody = { mail: email, motDePasse: password };
      console.log('Request Body:', requestBody);

      const response1 = await fetch('http://localhost:8080/api/membre/findId', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (response1.ok) {
        const responseData = await response1.text();
        console.log('Response Data:', responseData);
        return responseData;
      } else {
        const errorData = await response1.json();
        console.error('Error fetching member ID:', errorData);
        throw new Error(errorData.message || 'Failed to fetch member ID');
      }
    } catch (error) {
      console.error('Error during fetchMemberId:', error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const requestBody = { mail: user, motDePasse: pwd };
      console.log('Request Body:', requestBody);

      const response = await fetch('http://localhost:8080/api/membre/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (response.ok) {
        const responseData = await response.json();
        console.log('Response Data:', responseData);

        const memberId = await fetchMemberId(user, pwd);
        console.log('Response1 Data:', memberId);

        navigate(`/mesProjets/${memberId}`);
      } else {
        const errorData = await response.json();
        console.error('Error during login:', errorData);
        setErrMsg(errorData.message || 'Failed to login');
      }
    } catch (error) {
      console.error('Error during login:', error);
      setErrMsg('An unexpected error occurred. Please try again.');
    }
  };
    
    
    return (
        <div className="content">
            <Row>
                <Col md="8">
                    <Card>
                        <CardHeader>
                            <h5 className="title">Login</h5>
                        </CardHeader>
                        <CardBody>
                            <p className={errMsg ? 'errmsg' : 'offscreen'} aria-live="assertive">{errMsg}</p>
                            <h1>Sign In</h1>
                            <Form onSubmit={handleSubmit}>
                                <FormGroup>
                                    <label>Username</label>
                                    <Input
                                        type="text"
                                        onChange={(e) => setUser(e.target.value)}
                                        value={user}
                                        required
                                    />
                                </FormGroup>
                                <FormGroup>
                                    <label>Password</label>
                                    <Input
                                        type="password"
                                        onChange={(e) => setPwd(e.target.value)}
                                        value={pwd}
                                        required
                                    />
                                </FormGroup>
                                <Button type="submit" className="btn btn-primary">Sign In</Button>
                                <Link to="/inscription">
                                    <Button className="btn btn-primary">Sign Up</Button>
                                </Link>
                            </Form>
                            <p>
                                Need an Account?<br />
                                <Link to="/inscription">Sign Up</Link>
                            </p>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Login;
