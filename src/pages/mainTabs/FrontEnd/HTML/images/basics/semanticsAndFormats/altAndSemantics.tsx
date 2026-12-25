import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AltAndSemantics = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/basics/semanticsAndFormats/altAndSemantics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Alt Text & Semantics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AltAndSemantics;
