import React, { useState, useEffect } from 'react';
import { Card, CardBody, Col, Row, Form, FormGroup, Input, Button } from 'reactstrap';
import Axios from 'axios';
import { Link } from 'react-router-dom';
import 'animate.css/animate.min.css';
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import { UserEmailProvider } from "../../contexts/UserEmailContext";

const Login = () => {
    const [userEmail, setUser] = useState('');
    const [pwd, setPwd] = useState('');
    const [errMsg, setErrMsg] = useState('');
    const [loggedIn, setLoggedIn] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userEmail)) {
            setErrMsg('Email invalide');
            return;
        }
    
        try {
            const response = await Axios.post('http://localhost:8080/api/Login/auth', {
                email: userEmail,
                motDePasse: pwd
            });
        
            console.log(response.data);
        
            if (response.status === 200) {
                if (response.data === 'Login successful') {
                    setLoggedIn(true);
                    localStorage.setItem('userEmail', userEmail);
                } else if (response.data === 'Mot de passe incorrect') {
                    setErrMsg('Mot de passe incorrect');
                } else if (response.data === 'Email incorrect') {
                    setErrMsg('Cet utilisateur n\'existe pas. Veuillez vous inscrire.');
                } else {
                    setErrMsg('Email et mot de passe incorrects');
                }
            } else if (response.status === 401) {
                setErrMsg(response.data);
            } else {
                setErrMsg('Erreur de serveur');
            }
        } catch (err) {
            console.error(err);
            setErrMsg('Vérifiez vos informations');
        }
        
    };
    
    
    

    useEffect(() => {
        if (loggedIn) {
            window.location.href = `/mesProjetsMembre?email=${userEmail}`;
        }
    }, [loggedIn, userEmail]);

    return (
        <ButtonColorContext.Consumer>
        {({ color, changeColor }) => (
          <React.Fragment>
    <UserEmailProvider>

        <div className="login-container">
            <Row className="justify-content-center align-items-center vh-100">
                <Col md="4" className="text-center animate__animated animate__fadeInDown">
                    <h2 className="mb-4">Bienvenue sur notre site</h2>
                    <img
                        src="https://coser.tn/wp-content/uploads/2023/05/12146011_Wavy_Gen-01_Single-07-1-1024x1024.jpg"
                        alt="Illustration"
                        className="img-fluid mb-4 animate__animated animate__fadeInDown"
                    />
                </Col>
                <Col md="6" className="animate__animated animate__fadeInDown" >
                    <Card className="p-4" style={{height:"470px",marginTop:"69px"}}>
                        <p className="text-muted text-center mb-4" style={{marginTop:"50px"}}>Connectez-vous pour accéder à votre compte</p>
                        <CardBody>
                            <Form onSubmit={handleSubmit}>
                                <FormGroup>
                                    <label style={{ fontWeight: 'bold', fontSize: '14px', color: '#fff' }}>Email</label>
                                    <Input
                                        type="email"
                                        placeholder="Email"
                                        value={userEmail}
                                        onChange={(e) => setUser(e.target.value)}
                                        required
                                        style={{ borderRadius: '8px', padding: '12px' }}
                                    />
                                </FormGroup>
                                <FormGroup>
                                    <label style={{ fontWeight: 'bold', fontSize: '14px', color: '#fff' }}>Mot de passe</label>
                                    <Input
                                        type="password"
                                        placeholder="Mot de passe"
                                        value={pwd}
                                        onChange={(e) => setPwd(e.target.value)}
                                        required
                                        style={{ borderRadius: '8px', padding: '12px' }}
                                    />
                                </FormGroup>
                                <Button
                                    type="submit"
                                    color={color}
                                    block
                                    style={{
                                        borderRadius: '8px',
                                        padding: '12px',
                                        fontWeight: 'bold',
                                        fontSize: '16px',
                                        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
                                        transition: 'background-color 0.3s ease, color 0.3s ease',
                                        backgroundColor: '#007bff',
                                        color: '#fff',
                                    }}
                                >
                                    S'authentifier
                                </Button>
                            </Form>
                            {errMsg && <p className="text-danger mt-3">{errMsg}</p>}
                            <p className="text-center mt-3">
                                Pas de compte ? <Link to="/inscription" style={{ color: '#007bff', textDecoration: 'underline' }}>S'inscrire</Link>
                            </p>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </div>
        </UserEmailProvider>

           <FixedPlugin2 color={color} handleBgClick={changeColor} />
           </React.Fragment>
         )}
       </ButtonColorContext.Consumer>
    );
};

export default Login;

