kiwi.plugin('hermes_join', function(kiwi) {
    const join_re = /^\*\*\* Can not join (#[^:]+): Your class is not allowed$/;

    kiwi.on('irc.raw.NOTICE', function(cmd, event, network) {
        if (event.params.length !== 2) {
            return;
        }
        
        let match = event.params[1].match(join_re);
        if (!match) {
            return;
        }

        let username = kiwi.state.getSetting(['settings', 'hermes', 'ircuser'].join('.'));
        let irckey = kiwi.state.getSetting(['settings', 'hermes', 'irckey'].join('.'))
        let channel = match[1];
        kiwi.state.$emit("input.raw", `/msg hermes !enter ${channel} ${username} ${irckey}`);
    });
});
