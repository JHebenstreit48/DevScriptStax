import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Linodes = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/basics/coreServices/linodes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Linodes (Compute)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Linodes;
