"use client";

import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 400px;
  margin: 100px auto;
  padding: 30px;
  background-color: white;
  border-radius: 10px;
  text-align: center;
`;

const LoginButton = styled.a`
  display: inline-block;
  margin-top: 15px;
  padding: 12px 20px;
  background-color: #24292e;
  color: white;
  text-decoration: none;
  border-radius: 6px;

  &:hover {
    background-color: #444d56;
  }
`;

const ErrorText = styled.p`
  color: red;
`;

export default function Login({ message }: { message: string }) {
  return (
    <Wrapper>
      <h1>OAuth App</h1>
      <p>Log in with GitHub to see your profile info.</p>
      {message && <ErrorText>{message}</ErrorText>}
      <LoginButton href="/api/auth/login">Sign in with GitHub</LoginButton>
    </Wrapper>
  );
}
