import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VirtualMachines = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/coreServices/virtualMachines';

  return (
    <>
      <PageLayout>
        <PageTitle title="Virtual Machines" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VirtualMachines;
