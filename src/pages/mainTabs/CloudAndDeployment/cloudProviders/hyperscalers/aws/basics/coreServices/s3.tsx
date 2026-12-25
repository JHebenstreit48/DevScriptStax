import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const S3 = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/coreServices/s3';

  return (
    <>
      <PageLayout>
        <PageTitle title="S3 (Storage)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default S3;
