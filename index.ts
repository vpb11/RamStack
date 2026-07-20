import { Hono } from 'hono';
import { serveStatic } from 'hono/bun'

const app = new Hono;

//---------------------------------
//   Backend Handling Routes
//---------------------------------
app.get("/api/test", (c) => {
    return c.json({res: 0})
})


//---------------------------------
//   Frontend Serve Static Pages
//---------------------------------
app.use('*', serveStatic({
  root: './frontend/dist',
  rewriteRequestPath: (path) => (path.includes('.') ? path : '/index.html'),
}))

export default app;