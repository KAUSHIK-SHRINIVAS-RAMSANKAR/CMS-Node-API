module.exports = {
	apps: [
		{
			name: 'project-name',
			script: 'node_modules/nodemon',
			args: '-r tsconfig-paths/register src/main.ts',
			watch: true,
			ignore_watch: ['node_modules', 'logs'],
			exec_mode: 'cluster',
			instances: '1',
			merge_logs: true,
			env: {
				PORT: 8080,
				NODE_ENV: 'development'
			},
			env_production: {
				NODE_ENV: 'production',
				script: 'dist/main.js',
				watch: false,
				exec_mode: 'cluster'
			}
		}
	]
};
