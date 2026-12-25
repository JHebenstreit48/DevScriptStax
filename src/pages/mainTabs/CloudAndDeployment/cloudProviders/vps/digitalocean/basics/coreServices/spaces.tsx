import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Spaces = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/basics/coreServices/spaces';

  return (
    <>
      <PageLayout>
        <PageTitle title="Spaces (Object Storage)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Spaces;
