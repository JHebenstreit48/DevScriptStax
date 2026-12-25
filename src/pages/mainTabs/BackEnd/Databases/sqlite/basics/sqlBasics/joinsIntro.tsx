import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const JoinsIntro = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/basics/sqlBasics/joinsIntro';

  return (
    <>
      <PageLayout>
        <PageTitle title="Joins (Intro)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default JoinsIntro;
