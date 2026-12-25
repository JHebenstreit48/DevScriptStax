import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CloudConsoleOverview = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/fundamentals/cloudConsoleOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cloud Console Overview" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CloudConsoleOverview;
