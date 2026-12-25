import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FormatFallbacks = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/advanced/delivery/formatFallbacks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Format Fallbacks & Negotiation" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FormatFallbacks;
