import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const GcloudCLISetup = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/fundamentals/gcloudCLISetup';

  return (
    <>
      <PageLayout>
        <PageTitle title="gcloud CLI Setup" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default GcloudCLISetup;
