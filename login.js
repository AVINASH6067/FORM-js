export default function login(){
    return `
    <html>
    <head>
    <link rel="stylesheet" href="/style.css">
    <form action ="/submit" method = "POST">
    <input type='text' placeholder='Username'/>
        <input type='password' placeholder='Password'/>
        <button>Login</button>
        </form>
        <a href="/">Home Page</a>`
}