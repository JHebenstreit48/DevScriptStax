import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CDNAndClientHints = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/advanced/delivery/cdnAndClientHints';

  return (
    <>
      <PageLayout>
        <PageTitle title="CDN & Client Hints (DPR / Width)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CDNAndClientHints;
