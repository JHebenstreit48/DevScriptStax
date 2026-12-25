import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ScalewayCLI = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/scaleway/advanced/automation/scalewayCLI';

  return (
    <>
      <PageLayout>
        <PageTitle title="Scaleway CLI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ScalewayCLI;
