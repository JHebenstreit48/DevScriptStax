import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CloudManagerOverview = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/basics/fundamentals/cloudManagerOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cloud Manager Overview" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CloudManagerOverview;
