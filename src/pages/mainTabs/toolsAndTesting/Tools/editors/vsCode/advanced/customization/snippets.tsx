import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Snippets = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/customization/snippets';

  return (
    <>
      <PageLayout>
        <PageTitle title="Snippets" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Snippets;
