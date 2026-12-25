import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Droplets = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/basics/coreServices/droplets';

  return (
    <>
      <PageLayout>
        <PageTitle title="Droplets (Compute)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Droplets;
