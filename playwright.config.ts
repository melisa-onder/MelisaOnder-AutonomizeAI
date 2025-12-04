import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 3,
  reporter: 'html',
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    //trace: 'retain-on-failure',
    //video: 'retain-on-failure',
  },

  projects: [

    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: {width: 1900, height: 1080} 
      },
    },
    
  ],

});

/*
  {
    name: 'chromium',
    use: { 
      ...devices['Desktop Chrome'],
      viewport: {width: 1900, height: 1080} 
    },
  },

  {
    name: 'firefox',
    use: { 
      ...devices['Desktop Firefox'],
      viewport: {width: 1850, height: 1000} 
    },
  },

  {
    name: 'webkit',
    use: { 
      ...devices['Desktop Safari'],
      viewport: {width: 1850, height: 1000}  
    },
  },

  {
    name: 'Google Chrome',
    use: { 
      ...devices['Desktop Chrome'], 
      channel: 'chrome',
      viewport: { width: 1800, height: 1000 },
    },
  },

  {
    name: 'Microsoft Edge',
    use: { 
      ...devices['Desktop Edge'], 
      channel: 'msedge',
      viewport: { width: 1800, height: 1000 }, 
    },
  },

  {
    name: 'Mobile Chrome',
    use: { ...devices['Pixel 5'] },
  },

  {
    name: 'Mobile Safari',
    use: { ...devices['iPhone 15'] },
  },
*/