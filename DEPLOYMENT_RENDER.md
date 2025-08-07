# Frontend Deployment Guide for Render

This guide will walk you through deploying the SensAI frontend to Render.

## Prerequisites

1. **Render Account**: Sign up at [render.com](https://render.com)
2. **GitHub Repository**: Your code should be in a GitHub repository
3. **Backend Deployment**: Ensure your backend is already deployed and accessible
4. **Environment Variables**: Prepare your environment variables

## Step 1: Prepare Your Repository

### 1.1 Ensure Required Files Are Present

Make sure these files are in your `sensai-frontend/` directory:
- `render.yaml` - Render configuration (created above)
- `package.json` - Node.js dependencies
- `next.config.ts` - Next.js configuration
- `src/` - Your application code

### 1.2 Commit and Push Your Changes

```bash
git add .
git commit -m "feat: add Render deployment configuration for frontend"
git push origin main
```

## Step 2: Deploy to Render

### 2.1 Create a New Web Service

1. Go to your Render dashboard
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Select the repository containing your code

### 2.2 Configure the Service

**Basic Settings:**
- **Name**: `sensai-frontend`
- **Environment**: `Node`
- **Region**: Choose closest to your users
- **Branch**: `main` (or your default branch)
- **Root Directory**: `sensai-frontend` (since your frontend is in this subdirectory)
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`

### 2.3 Set Environment Variables

In the Render dashboard, go to "Environment" tab and add these variables:

**Required Variables:**
```
NEXTAUTH_URL=https://your-frontend-domain.onrender.com
NEXTAUTH_SECRET=your-secret-key-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
BACKEND_URL=https://your-backend-domain.onrender.com
NEXT_PUBLIC_BACKEND_URL=https://your-backend-domain.onrender.com
NEXT_PUBLIC_APP_URL=https://your-frontend-domain.onrender.com
JUDGE0_API_URL=https://your-judge0-domain.com
```

**Important Notes:**
- Replace `your-frontend-domain.onrender.com` with your actual Render frontend URL
- Replace `your-backend-domain.onrender.com` with your actual Render backend URL
- Generate a secure `NEXTAUTH_SECRET` using: `openssl rand -base64 32`

### 2.4 Deploy

Click "Create Web Service" to start the deployment.

## Step 3: Verify Deployment

### 3.1 Check Build Logs

Monitor the build process in the Render dashboard. Common issues:
- Missing dependencies in `package.json`
- Environment variable issues
- Build errors from TypeScript or ESLint

### 3.2 Test the Application

Once deployed, test your application:

```bash
# Test the main page
curl https://your-frontend-domain.onrender.com

# Test the login page
curl https://your-frontend-domain.onrender.com/login

# Test API routes
curl https://your-frontend-domain.onrender.com/api/auth/providers
```

### 3.3 Check Logs

In Render dashboard, go to "Logs" tab to monitor:
- Application logs
- Error messages
- Performance metrics

## Step 4: Configure Custom Domain (Optional)

1. Go to "Settings" tab in your Render service
2. Click "Add Custom Domain"
3. Follow the DNS configuration instructions

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check `package.json` for missing dependencies
   - Verify Node.js version compatibility
   - Check build logs for specific errors
   - Ensure all environment variables are set

2. **Runtime Errors**
   - Verify all environment variables are set correctly
   - Check application logs for error details
   - Ensure backend URL is accessible from frontend

3. **404 Errors**
   - Check if the build completed successfully
   - Verify the start command is correct
   - Check if the application is listening on the correct port
   - Ensure all routes are properly configured

4. **Authentication Issues**
   - Verify `NEXTAUTH_URL` matches your frontend URL exactly
   - Check that `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are correct
   - Ensure backend authentication endpoints are accessible

5. **CORS Issues**
   - Verify `NEXT_PUBLIC_BACKEND_URL` is set correctly
   - Check that backend CORS settings allow your frontend domain
   - Test API calls from browser developer tools

### If Deployment Still Fails

Try these approaches:

1. **Check Build Logs**: Look for specific error messages in Render dashboard
2. **Test Locally**: Run the build locally to identify issues:
   ```bash
   cd sensai-frontend
   npm install
   npm run build
   npm start
   ```

3. **Verify Environment Variables**: Double-check all environment variables are set correctly
4. **Check Dependencies**: Ensure all required packages are in `package.json`

### Useful Commands

```bash
# Test local build
cd sensai-frontend
npm install
npm run build
npm start

# Check environment variables
echo $NEXTAUTH_URL
echo $NEXT_PUBLIC_BACKEND_URL
```

## Monitoring and Maintenance

### 1. Set Up Monitoring
- Configure health checks
- Set up error tracking
- Monitor performance metrics

### 2. Regular Maintenance
- Keep dependencies updated
- Monitor logs for issues
- Test functionality regularly

### 3. Scaling Considerations
- Render starter plan has limitations
- Consider upgrading for higher traffic
- Implement caching strategies

## Next Steps

After successful frontend deployment:
1. Test end-to-end functionality
2. Configure custom domain if needed
3. Set up monitoring and alerts
4. Test authentication flow
5. Verify all features work correctly

## Support

If you encounter issues:
1. Check Render documentation
2. Review application logs
3. Test locally first
4. Contact Render support if needed
