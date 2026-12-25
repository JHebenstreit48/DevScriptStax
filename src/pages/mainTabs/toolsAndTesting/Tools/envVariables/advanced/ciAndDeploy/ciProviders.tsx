import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CIProviders = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/advanced/ciAndDeploy/ciProviders';

  return (
    <>
      <PageLayout>
        <PageTitle title="CI Providers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CIProviders;
