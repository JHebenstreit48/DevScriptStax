import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StructuredData = () => {
  const markdownFilePath = 'FrontEnd/HTML/Advanced/Topics/seoAndMetadata/structuredData';

  return (
    <>
      <PageLayout>
        <PageTitle title="Structured Data (JSON-LD)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StructuredData;
