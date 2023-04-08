# node.js basics

node runs javascript outside the browser. this means you can make servers, read files and talk to databases.

core modules are built in:
- `fs` for files
- `http` for servers
- `path` for file paths
- `os` for system info
- `events` for event emitters

npm is the package manager. `npm init` starts a project and `npm install` adds libraries.

node is single threaded but uses an event loop to handle many things at once.
