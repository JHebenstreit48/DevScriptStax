import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Internationalization = () => {
  const markdownFilePath = 'FrontEnd/HTML/Advanced/Topics/seoAndMetadata/internationalization';

  return (
    <>
      <PageLayout>
        <PageTitle title="Internationalization (lang / dir)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Internationalization;
