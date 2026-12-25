import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StackScripts = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/advanced/deployment/stackscripts';

  return (
    <>
      <PageLayout>
        <PageTitle title="StackScripts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StackScripts;
