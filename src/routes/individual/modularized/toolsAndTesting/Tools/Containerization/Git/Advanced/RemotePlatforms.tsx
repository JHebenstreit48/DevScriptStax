import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const GitHub = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/Containerization/Git/Advanced/RemotePlatforms/GitHub'));
const GitLab = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/Containerization/Git/Advanced/RemotePlatforms/GitLab'));
const GitHubAndGitLabCICD = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/Containerization/Git/Advanced/RemotePlatforms/GitHubAndGitLabCICD'));
const SSHAuthentication = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/Containerization/Git/Advanced/RemotePlatforms/sshAuthentication'));

const RemotePlatforms: RouteObject[] = [
  {
    path: '/git/advanced/remote-platforms/github',
    element: <GitHub />,
  },
  {
    path: '/git/advanced/remote-platforms/gitlab',
    element: <GitLab />,
  },
  {
    path: '/git/advanced/remote-platforms/cicd',
    element: <GitHubAndGitLabCICD />,
  },
  {
    path: '/git/advanced/remote-platforms/ssh-authentication',
    element: <SSHAuthentication />,
  },
];

export default RemotePlatforms;
