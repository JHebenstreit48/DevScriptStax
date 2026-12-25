import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ImagePerformance = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/advanced/performance/imagePerformance';

  return (
    <>
      <PageLayout>
        <PageTitle title="Image Performance (loading / decoding / fetchpriority)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ImagePerformance;
