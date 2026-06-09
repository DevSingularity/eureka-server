# Email Receiver Application

TODO: Mail sending application integration and email parsing using mailparser and nodemailer npm packages.

## Deployment on AWS of receiver application

1. Create a new AWS account or use an existing one.
2. Create a new EC2 instance with the desired specifications (e.g., t2.micro or medium, Ubuntu).
3. Create a key-value pair for SSH access to the EC2 instance.
4. Firewall settings: Create a new security group
5. Create instance.
6. After instance is created, go to the security group settings and allow inbound traffic on the necessary ports (e.g., **22 for SSH, 25 for SMTP (anywhere)**, 80 for HTTP, 443 for HTTPS).
7. Connect the EC2 instance and install Nodejs, npm, and any other necessary dependencies for your application.
    `sudo apt update`
    `sudo apt install curl`
    `curl -sL https://deb.nodesource.com/setup_18.x | sudo bash -`
    `sudo bash /tmp/nodesource_setup.sh`
    `sudo apt install nodejs`
8. Clone your repo into the EC2 instance and navigate to the project directory.
9. Install the necessary dependencies for your application using npm.
10. Start your application using npm start or the appropriate command for your application.

11. Login to cloudflare and create a new account or use an existing one.
12. Add your domain to Cloudflare and follow the instructions to update your domain's nameservers to point to Cloudflare's nameservers.
13. Once your domain is added to Cloudflare, go to the DNS settings and create a new A record that points to the public IP address of your EC2 instance. For example, if your domain is `example.com`, you can create an A record (name: `mail`) for subdomain `mail.example.com` that points to the IP address of your EC2 instance.

14. After the DNS settings are updated, you can send an email to the domain (eg. test@example.com). Now this email which is sent will find the MX record of the domain and then fill the IP address of the EC2 and then send the email to EC2 instance. You can check the logs of your application to see if the email is received successfully.
15. You can use npm package like `mailparser` to parse the email and extract the necessary information (e.g., sender, recipient, subject, body) for further processing in your application and `nodemailer` to send email responses if needed.