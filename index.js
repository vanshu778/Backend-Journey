const express = require('express');
const app = express();
const PORT = 4000;
require('dotenv').config()

const githubData = {
  "login": "vanshu778",
  "url": "https://api.github.com/users/vanshu778",
  "html_url": "https://github.com/vanshu778",
  "followers_url": "https://api.github.com/users/vanshu778/followers",
  "following_url": "https://api.github.com/users/vanshu778/following{/other_user}",
  "starred_url": "https://api.github.com/users/vanshu778/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/vanshu778/subscriptions",
  "organizations_url": "https://api.github.com/users/vanshu778/orgs",
  "repos_url": "https://api.github.com/users/vanshu778/repos",
  "events_url": "https://api.github.com/users/vanshu778/events{/privacy}",
  "received_events_url": "https://api.github.com/users/vanshu778/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Vanshika Thesiya",
  "company": null,
  "blog": "https://vanshu778.vercel.app/",
  "location": "Ahmedabad",
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 34,
  "public_gists": 0,
  "followers": 6,
  "following": 13,
  "created_at": "2022-03-15T09:53:06Z",
  "updated_at": "2025-08-02T09:18:38Z"
}
app.get('/', (req, res) => {
  res.send('Hello World!');
}); 

app.get('/twitter', (req, res) => {
  res.send('<h2>Welcome to Twitter</h2>');
});

app.get('/login',(req,res) => {
  res.send('<h1>Please login </h1>')
})

app.get('/youtube',(req,res)=>{
  res.send('<h2>Chai aur code</h2>')
})

app.get('/github',(req,res)=>{
  res.json(githubData)
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});