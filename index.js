const SMTPServer = require('smtp-server').SMTPServer;

const server = new SMTPServer({
    allowInsecureAuth: true, // allow authentication over non-secure connection
    authOptional: true, // allow clients to connect without authentication

    onConnect(session, callback) {
        // callback(new Error('Connection rejected')); //reject all mails
        console.log('onConnect:' + session.id);
        callback(); //accept the connection
    },

    onMailFrom(address, session, callback) {
        console.log('onMailFrom:' + address.address, session.id);
        callback(); //accept the mail
    },

    onRcptTo(address, session, callback) {
        console.log('onRcptTo:' + address.address, session.id);
        callback(); //accept the recipient
    },

    onData(stream, session, callback) {
        stream.on('data', (data) => {
            console.log('onData:' + data.toString(), session.id);
        });
        stream.on('end', () => {
            callback(); //accept the data
        });
    }
});

// SMTP server works on port 25 (always)
server.listen(25, () => console.log('SMTP server is running on port 25'));