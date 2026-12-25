import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EC2 = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/coreServices/ec2';

  return (
    <>
      <PageLayout>
        <PageTitle title="EC2 (Compute)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EC2;
