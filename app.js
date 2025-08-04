function emailSend() {
  Email.send({
    Host : "s1.maildns.net",
    Username : "hamxa.javed311@gmail.com",
    Password : "Hamza@311",
    To : 'code.with.hamxa@gmail.com',
    From : " 4f1a30fe-a0a0-4230-85c8-a8674a2c67c9",
    Subject : "This is the subject",
    Body : "And this is the body"
}).then(
  message => alert(message)
);
}