import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CROSSSELF = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/joins/crossSELF';

  return (
    <>
      <PageLayout>
        <PageTitle title="CROSS & SELF" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CROSSSELF;
