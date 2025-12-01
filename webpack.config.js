module.exports = {
    mode : 'development',
    plugins: new ModuleFederationPlugin({
        name : 'microfrontendreactapp',
        filename: 'remoteEntry.js',
        remotes :
        {
            microfrontendreactapp : 'microfrontendreactapp@http://localhost:3001/remoteEntry.js',
        },
        exposes: {
            './mfeCard': './src/components/mfeCard',
        },
        shared : {
            react : {
                singleton : true,   
            },
            "react-dom" : {
                singleton : true,
            }

        }
    }),
};