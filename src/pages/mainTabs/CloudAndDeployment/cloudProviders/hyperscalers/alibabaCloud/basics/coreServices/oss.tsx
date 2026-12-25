import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OSS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/coreServices/oss';

  return (
    <>
      <PageLayout>
        <PageTitle title="OSS (Object Storage)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OSS;
