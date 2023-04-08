# modules

commonjs uses `require`:
```js
const fs = require('fs');
```

es modules uses `import`:
```js
import fs from 'fs';
```

for es modules to work in node add `"type": "module"` to package.json or use `.mjs` files.

i mostly used commonjs while learning because most tutorials still use it.
