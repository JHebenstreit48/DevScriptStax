import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Volumes = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/coreServices/volumes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Volumes (Block Storage)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Volumes;
