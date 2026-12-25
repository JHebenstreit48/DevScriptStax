import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ARMAndBicep = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/infrastructureAsCode/armAndBicep';

  return (
    <>
      <PageLayout>
        <PageTitle title="ARM Templates & Bicep" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ARMAndBicep;
