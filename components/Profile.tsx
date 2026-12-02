"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { GitHubUser } from "@/types/GitHubUser";

const Wrapper = styled.div`
  max-width: 400px;
  margin: 60px auto;
  padding: 30px;
  background-color: white;
  border-radius: 10px;
  text-align: center;
`;

const Avatar = styled(Image)`
  border-radius: 50%;
`;

const Username = styled.p`
  color: gray;
  margin-top: -10px;
`;

const Stats = styled.div`
  display: flex;
  justify-content: space-around;
  margin: 20px 0;
`;

const LogoutButton = styled(Link)`
  display: inline-block;
  margin-top: 15px;
  padding: 10px 20px;
  border: 1px solid #24292e;
  color: #24292e;
  text-decoration: none;
  border-radius: 6px;
`;

export default function Profile({ user }: { user: GitHubUser }) {
  return (
    <Wrapper>
      <Avatar src={user.avatar_url} alt="profile picture" width={100} height={100} />
      <h2>{user.name ?? user.login}</h2>
      <Username>@{user.login}</Username>

      {user.bio && <p>{user.bio}</p>}
      {user.email && <p>Email: {user.email}</p>}

      <Stats>
        <div>
          <strong>{user.public_repos}</strong>
          <p>Repos</p>
        </div>
        <div>
          <strong>{user.followers}</strong>
          <p>Followers</p>
        </div>
        <div>
          <strong>{user.following}</strong>
          <p>Following</p>
        </div>
      </Stats>

      <a href={user.html_url} target="_blank">
        View GitHub profile
      </a>
      <br />
      {/* nothing is saved so going back home basically logs you out */}
      <LogoutButton href="/">Log out</LogoutButton>
    </Wrapper>
  );
}
